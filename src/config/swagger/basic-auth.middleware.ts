import type { NextFunction, Request, Response } from 'express';

export function basicAuthMiddleware(
  users: Record<string, string>,
): (req: Request, res: Response, next: NextFunction) => void {
  return (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Basic ')) {
      res.setHeader('WWW-Authenticate', 'Basic realm="Swagger Documentation"');
      res.status(401).send('Unauthorized');
      return;
    }

    const base64Credentials = authHeader.slice(6);
    const decoded = Buffer.from(base64Credentials, 'base64').toString('utf-8');
    const separatorIndex = decoded.indexOf(':');
    const username = decoded.slice(0, separatorIndex);
    const password = decoded.slice(separatorIndex + 1);

    if (users[username] !== undefined && users[username] === password) {
      next();
      return;
    }

    res.setHeader('WWW-Authenticate', 'Basic realm="Swagger Documentation"');
    res.status(401).send('Unauthorized');
  };
}
