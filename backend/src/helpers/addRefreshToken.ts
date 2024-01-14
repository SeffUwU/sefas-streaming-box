import { FastifyReply } from 'fastify';

export default function addRefreshToken(
  res: FastifyReply,
  token: string,
  expireSeconds: number,
) {
  res.cookie('refreshToken', token, {
    maxAge: expireSeconds,
    httpOnly: true,
    secure: process.env?.NODE_ENV !== 'dev',
    sameSite: false,
    path: '/',
  });
}
