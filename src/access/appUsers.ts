import type { Access, FieldAccess } from 'payload'

export const isPayloadAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const isActiveAppUser: Access = ({ req }) =>
  req.user?.collection === 'users' && req.user.status === 'active'

export const appUserOrAdmin: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  return req.user?.collection === 'users' && req.user.status === 'active'
}

export const adminFieldAccess: FieldAccess = ({ req }) => req.user?.collection === 'admins'

export const ownUserFieldAccess: FieldAccess = ({ req, id }) =>
  req.user?.collection === 'admins' || (req.user?.collection === 'users' && req.user.id === id)
