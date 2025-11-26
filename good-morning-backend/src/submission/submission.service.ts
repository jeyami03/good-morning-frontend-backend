import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { SubmissionQueryResult } from './interface/submission.interface';

@Injectable()
export class SubmissionService {
    constructor(private prisma: PrismaService) { }
    private readonly MAX_PAGE_SIZE = 100;

    async getById(id: number) {
        try {
            const query = Prisma.sql`
            SELECT id, full_name, phone_number, email_address, created_at, is_deleted
            FROM user_submissions
            WHERE id = ${id} AND is_deleted = false
            LIMIT 1
        `;

            const result = await this.prisma.$queryRaw<SubmissionQueryResult[]>(query);
            return result[0];
        } catch (error) {
            console.error(error);
            throw new Error('Failed to get submission by id');
        }
    }


    async getAll(
        page: number = 1,
        limit: number = 50,
        search: string = '',
        sort: string = 'createdAt',
        sortOrder: 'asc' | 'desc' = 'desc',
    ) {
        try {
            const validatedLimit = Math.min(limit, this.MAX_PAGE_SIZE);
            const offset = (page - 1) * validatedLimit;

            // Map camelCase to snake_case for sort column
            const sortColumnMap: Record<string, string> = {
                createdAt: 'created_at',
                fullName: 'full_name',
                phoneNumber: 'phone_number',
                emailAddress: 'email_address',
            };
            const sortColumn = sortColumnMap[sort] || 'created_at';
            const safeSortOrder = sortOrder === 'asc' ? 'asc' : 'desc';

            // Build search condition SQL with proper escaping
            const searchSql = search
                ? Prisma.raw(`AND (full_name ILIKE '%${search.replace(/'/g, "''")}%' OR phone_number ILIKE '%${search.replace(/'/g, "''")}%' OR email_address ILIKE '%${search.replace(/'/g, "''")}%')`)
                : Prisma.raw('');

            const result = await this.prisma.$queryRaw<
                {
                    submissions: SubmissionQueryResult[];
                    total: bigint;
                }[]
            >`
        WITH submission_data AS (
          SELECT 
            id, full_name, phone_number, email_address, created_at, is_deleted
          FROM user_submissions 
          WHERE is_deleted = false 
          ${searchSql}
          ORDER BY ${Prisma.raw(sortColumn)} ${Prisma.raw(safeSortOrder)}
          LIMIT ${validatedLimit} OFFSET ${offset}
        ),
        total_count AS (
          SELECT COUNT(*) as total FROM user_submissions WHERE is_deleted = false
        )
        SELECT 
          (SELECT json_agg(submission_data.*) FROM submission_data) as submissions,
          (SELECT total FROM total_count) as total
      `;

            const submissions = result[0]?.submissions || [];
            const total = Number(result[0]?.total || 0);
            const hasMore = offset + validatedLimit < total;

            return {
                submissions: submissions,
                total: total,
                hasMore: hasMore,
            };

        } catch (error) {
            console.error(error);
            throw new Error('Failed to get all submissions');
        }
    }

    async createSubmission(fullName: string, phoneNumber: string, emailAddress: string) {
        try {
            const query = Prisma.sql`
        INSERT INTO user_submissions (
          full_name, phone_number, email_address, created_at, updated_at
        )
        VALUES (
          ${fullName || null},
          ${phoneNumber || null},
          ${emailAddress || null},
          NOW(),
          NOW()
        )
        RETURNING *
      `;

            const result = await this.prisma.$queryRaw<SubmissionQueryResult[]>(query);
            return result[0];
        } catch (error) {
            console.error(error);
            throw new Error('Failed to create submission');
        }
    }


    async updateSubmission(id: number, fullName: string, phoneNumber: string, emailAddress: string) {
        try {
            const query = Prisma.sql`
            UPDATE user_submissions
            SET 
                full_name = ${fullName || null},
                phone_number = ${phoneNumber || null},
                email_address = ${emailAddress || null},
                updated_at = NOW()
            WHERE id = ${id} AND is_deleted = false
            RETURNING *
        `;

            const result = await this.prisma.$queryRaw<SubmissionQueryResult[]>(query);
            return result[0];
        } catch (error) {
            console.error(error);
            throw new Error('Failed to update submission');
        }
    }


    async deleteSubmission(id: number) {
        try {
            const query = Prisma.sql`
            UPDATE user_submissions
            SET is_deleted = true, updated_at = NOW()
            WHERE id = ${id} AND is_deleted = false
            RETURNING id
        `;

            const result = await this.prisma.$queryRaw<{ id: number }[]>(query);
            return result[0];
        } catch (error) {
            console.error(error);
            throw new Error('Failed to delete submission');
        }
    }
}
