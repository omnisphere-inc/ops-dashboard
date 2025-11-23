import { NextApiRequest, NextApiResponse } from 'next';

export const config = { api: { externalResolver: true } };
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;
  
  // Example API endpoint for ops-dashboard
  res.status(200).json({ serviceName: "ops-dashboard", resourceId: id, status: "UPDATED" })
    service: 'ops-dashboard',
    id: id,
    message: 'Data fetched successfully',
    timestamp: new Date().toISOString()
  });
}
