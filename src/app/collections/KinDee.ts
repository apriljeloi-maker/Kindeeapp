import type { Access, CollectionConfig } from 'payload'
import { cleanFood, cleanMeal, cleanProfile } from '../kindee/account-data'

const isUser: Access = ({ req }) => req.user?.collection === 'users'
const self: Access = ({ req }) => req.user?.collection === 'users' ? { id: { equals: req.user.id } } : false
const own: Access = ({ req }) => req.user?.collection === 'users' ? { owner: { equals: req.user.id } } : false
const mutation: Access = ({ req }) => req.user?.collection === 'users' && req.context.kindeeAccountMutation === true
const ownMutation: Access = args => args.req.context.kindeeAccountMutation === true ? own(args) : false

export const Users: CollectionConfig = {
  slug: 'users',
  auth: { tokenExpiration: 30 * 24 * 60 * 60, maxLoginAttempts: 8, lockTime: 10 * 60 * 1000 },
  admin: { hidden: true },
  access: { admin: () => false, create: ({ req }) => req.context.kindeeSignup === true, read: self, update: args => args.req.context.kindeeAccountMutation === true ? self(args) : false, delete: () => false },
  fields: [
    { name: 'profile', type: 'json', access: { create: () => false }, hooks: { beforeValidate: [({ value }) => value == null ? value : cleanProfile(value)] } },
    { name: 'language', type: 'select', options: ['th', 'en', 'zh'], access: { create: () => false } },
    { name: 'music', type: 'checkbox', defaultValue: false },
  ],
}

function ownedRecord(slug: 'fridge-foods' | 'meal-history', clean: typeof cleanFood | typeof cleanMeal): CollectionConfig {
  return {
    slug,
    admin: { hidden: true },
    access: { create: mutation, read: own, update: ownMutation, delete: ownMutation },
    hooks: {
      beforeValidate: [({ data, req, operation }) => {
        if (operation === 'create' && req.user?.collection === 'users') return { ...data, owner: req.user.id }
        return data
      }],
    },
    fields: [
      { name: 'owner', type: 'relationship', relationTo: 'users', required: true, index: true, maxDepth: 0, access: { update: () => false } },
      { name: 'record', type: 'json', required: true, hooks: { beforeValidate: [({ value }) => clean(value)] },
        validate: value => {
          const record = clean(value)
          return Boolean(record.name && (!('day' in record) || record.day)) || 'A valid name and date where required are needed.'
        },
      },
    ],
  }
}

export const FridgeFoods = ownedRecord('fridge-foods', cleanFood)
export const MealHistory = ownedRecord('meal-history', cleanMeal)
