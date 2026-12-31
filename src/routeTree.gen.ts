/* eslint-disable */

// @ts-nocheck

// noinspection JSUnusedGlobalSymbols

import { Route as rootRouteImport } from './routes/__root'
import { Route as IndexRouteImport } from './routes/index'
import { Route as AboutRouteImport } from './routes/about'
import { Route as AnimationsRouteImport } from './routes/animations'
import { Route as AnnouncementsRouteImport } from './routes/announcements'
import { Route as ApplyRouteImport } from './routes/apply'
import { Route as ArtistsRouteImport } from './routes/artists'
import { Route as ArtworkRouteImport } from './routes/artwork'
import { Route as AuthRouteImport } from './routes/auth'
import { Route as BotsRouteImport } from './routes/bots'
import { Route as CommissionRouteImport } from './routes/commission'
import { Route as EducationRouteImport } from './routes/education'
import { Route as FaqRouteImport } from './routes/faq'
import { Route as FeedRouteImport } from './routes/feed'
import { Route as InboxRouteImport } from './routes/inbox'
import { Route as InvestorsRouteImport } from './routes/investors'
import { Route as LegalRouteImport } from './routes/legal'
import { Route as PayRouteImport } from './routes/pay'
import { Route as ProfileRouteImport } from './routes/profile'
import { Route as RolesRouteImport } from './routes/roles'
import { Route as StoreRouteImport } from './routes/store'
import { Route as TeamRouteImport } from './routes/team'
import { Route as WhyHumanArtRouteImport } from './routes/why-human-art'
import { Route as ServicesIndexRouteImport } from './routes/services.index'
import { Route as ServicesSlugRouteImport } from './routes/services.$slug'

const IndexRoute = IndexRouteImport.update({ id: '/', path: '/', getParentRoute: () => rootRouteImport } as any)
const AboutRoute = AboutRouteImport.update({ id: '/about', path: '/about', getParentRoute: () => rootRouteImport } as any)
const AnimationsRoute = AnimationsRouteImport.update({ id: '/animations', path: '/animations', getParentRoute: () => rootRouteImport } as any)
const AnnouncementsRoute = AnnouncementsRouteImport.update({ id: '/announcements', path: '/announcements', getParentRoute: () => rootRouteImport } as any)
const ApplyRoute = ApplyRouteImport.update({ id: '/apply', path: '/apply', getParentRoute: () => rootRouteImport } as any)
const ArtistsRoute = ArtistsRouteImport.update({ id: '/artists', path: '/artists', getParentRoute: () => rootRouteImport } as any)
const ArtworkRoute = ArtworkRouteImport.update({ id: '/artwork', path: '/artwork', getParentRoute: () => rootRouteImport } as any)
const AuthRoute = AuthRouteImport.update({ id: '/auth', path: '/auth', getParentRoute: () => rootRouteImport } as any)
const BotsRoute = BotsRouteImport.update({ id: '/bots', path: '/bots', getParentRoute: () => rootRouteImport } as any)
const CommissionRoute = CommissionRouteImport.update({ id: '/commission', path: '/commission', getParentRoute: () => rootRouteImport } as any)
const EducationRoute = EducationRouteImport.update({ id: '/education', path: '/education', getParentRoute: () => rootRouteImport } as any)
const FaqRoute = FaqRouteImport.update({ id: '/faq', path: '/faq', getParentRoute: () => rootRouteImport } as any)
const FeedRoute = FeedRouteImport.update({ id: '/feed', path: '/feed', getParentRoute: () => rootRouteImport } as any)
const InboxRoute = InboxRouteImport.update({ id: '/inbox', path: '/inbox', getParentRoute: () => rootRouteImport } as any)
const InvestorsRoute = InvestorsRouteImport.update({ id: '/investors', path: '/investors', getParentRoute: () => rootRouteImport } as any)
const LegalRoute = LegalRouteImport.update({ id: '/legal', path: '/legal', getParentRoute: () => rootRouteImport } as any)
const PayRoute = PayRouteImport.update({ id: '/pay', path: '/pay', getParentRoute: () => rootRouteImport } as any)
const ProfileRoute = ProfileRouteImport.update({ id: '/profile', path: '/profile', getParentRoute: () => rootRouteImport } as any)
const RolesRoute = RolesRouteImport.update({ id: '/roles', path: '/roles', getParentRoute: () => rootRouteImport } as any)
const StoreRoute = StoreRouteImport.update({ id: '/store', path: '/store', getParentRoute: () => rootRouteImport } as any)
const TeamRoute = TeamRouteImport.update({ id: '/team', path: '/team', getParentRoute: () => rootRouteImport } as any)
const WhyHumanArtRoute = WhyHumanArtRouteImport.update({ id: '/why-human-art', path: '/why-human-art', getParentRoute: () => rootRouteImport } as any)
const ServicesIndexRoute = ServicesIndexRouteImport.update({ id: '/services/', path: '/services/', getParentRoute: () => rootRouteImport } as any)
const ServicesSlugRoute = ServicesSlugRouteImport.update({ id: '/services/$slug', path: '/services/$slug', getParentRoute: () => rootRouteImport } as any)

export interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/about': typeof AboutRoute
  '/animations': typeof AnimationsRoute
  '/announcements': typeof AnnouncementsRoute
  '/apply': typeof ApplyRoute
  '/artists': typeof ArtistsRoute
  '/artwork': typeof ArtworkRoute
  '/auth': typeof AuthRoute
  '/bots': typeof BotsRoute
  '/commission': typeof CommissionRoute
  '/education': typeof EducationRoute
  '/faq': typeof FaqRoute
  '/feed': typeof FeedRoute
  '/inbox': typeof InboxRoute
  '/investors': typeof InvestorsRoute
  '/legal': typeof LegalRoute
  '/pay': typeof PayRoute
  '/profile': typeof ProfileRoute
  '/roles': typeof RolesRoute
  '/store': typeof StoreRoute
  '/team': typeof TeamRoute
  '/why-human-art': typeof WhyHumanArtRoute
  '/services/$slug': typeof ServicesSlugRoute
  '/services/': typeof ServicesIndexRoute
}

export interface FileRoutesByTo {
  '/': typeof IndexRoute
  '/about': typeof AboutRoute
  '/animations': typeof AnimationsRoute
  '/announcements': typeof AnnouncementsRoute
  '/apply': typeof ApplyRoute
  '/artists': typeof ArtistsRoute
  '/artwork': typeof ArtworkRoute
  '/auth': typeof AuthRoute
  '/bots': typeof BotsRoute
  '/commission': typeof CommissionRoute
  '/education': typeof EducationRoute
  '/faq': typeof FaqRoute
  '/feed': typeof FeedRoute
  '/inbox': typeof InboxRoute
  '/investors': typeof InvestorsRoute
  '/legal': typeof LegalRoute
  '/pay': typeof PayRoute
  '/profile': typeof ProfileRoute
  '/roles': typeof RolesRoute
  '/store': typeof StoreRoute
  '/team': typeof TeamRoute
  '/why-human-art': typeof WhyHumanArtRoute
  '/services/$slug': typeof ServicesSlugRoute
  '/services': typeof ServicesIndexRoute
}

export interface FileRoutesById {
  __root__: typeof rootRouteImport
  '/': typeof IndexRoute
  '/about': typeof AboutRoute
  '/animations': typeof AnimationsRoute
  '/announcements': typeof AnnouncementsRoute
  '/apply': typeof ApplyRoute
  '/artists': typeof ArtistsRoute
  '/artwork': typeof ArtworkRoute
  '/auth': typeof AuthRoute
  '/bots': typeof BotsRoute
  '/commission': typeof CommissionRoute
  '/education': typeof EducationRoute
  '/faq': typeof FaqRoute
  '/feed': typeof FeedRoute
  '/inbox': typeof InboxRoute
  '/investors': typeof InvestorsRoute
  '/legal': typeof LegalRoute
  '/pay': typeof PayRoute
  '/profile': typeof ProfileRoute
  '/roles': typeof RolesRoute
  '/store': typeof StoreRoute
  '/team': typeof TeamRoute
  '/why-human-art': typeof WhyHumanArtRoute
  '/services/$slug': typeof ServicesSlugRoute
  '/services/': typeof ServicesIndexRoute
}

export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath
  fullPaths: '/' | '/about' | '/animations' | '/announcements' | '/apply' | '/artists' | '/artwork' | '/auth' | '/bots' | '/commission' | '/education' | '/faq' | '/feed' | '/inbox' | '/investors' | '/legal' | '/pay' | '/profile' | '/roles' | '/store' | '/team' | '/why-human-art' | '/services/$slug' | '/services/'
  fileRoutesByTo: FileRoutesByTo
  to: '/' | '/about' | '/animations' | '/announcements' | '/apply' | '/artists' | '/artwork' | '/auth' | '/bots' | '/commission' | '/education' | '/faq' | '/feed' | '/inbox' | '/investors' | '/legal' | '/pay' | '/profile' | '/roles' | '/store' | '/team' | '/why-human-art' | '/services/$slug' | '/services'
  id: '__root__' | '/' | '/about' | '/animations' | '/announcements' | '/apply' | '/artists' | '/artwork' | '/auth' | '/bots' | '/commission' | '/education' | '/faq' | '/feed' | '/inbox' | '/investors' | '/legal' | '/pay' | '/profile' | '/roles' | '/store' | '/team' | '/why-human-art' | '/services/$slug' | '/services/'
  fileRoutesById: FileRoutesById
}

export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute
  AboutRoute: typeof AboutRoute
  AnimationsRoute: typeof AnimationsRoute
  AnnouncementsRoute: typeof AnnouncementsRoute
  ApplyRoute: typeof ApplyRoute
  ArtistsRoute: typeof ArtistsRoute
  ArtworkRoute: typeof ArtworkRoute
  AuthRoute: typeof AuthRoute
  BotsRoute: typeof BotsRoute
  CommissionRoute: typeof CommissionRoute
  EducationRoute: typeof EducationRoute
  FaqRoute: typeof FaqRoute
  FeedRoute: typeof FeedRoute
  InboxRoute: typeof InboxRoute
  InvestorsRoute: typeof InvestorsRoute
  LegalRoute: typeof LegalRoute
  PayRoute: typeof PayRoute
  ProfileRoute: typeof ProfileRoute
  RolesRoute: typeof RolesRoute
  StoreRoute: typeof StoreRoute
  WhyHumanArtRoute: typeof WhyHumanArtRoute
  ServicesIndexRoute: typeof ServicesIndexRoute
  ServicesSlugRoute: typeof ServicesSlugRoute
}

declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/': { id: '/'; path: '/'; fullPath: '/'; preLoaderRoute: typeof IndexRouteImport; parentRoute: typeof rootRouteImport }
    '/about': { id: '/about'; path: '/about'; fullPath: '/about'; preLoaderRoute: typeof AboutRouteImport; parentRoute: typeof rootRouteImport }
    '/animations': { id: '/animations'; path: '/animations'; fullPath: '/animations'; preLoaderRoute: typeof AnimationsRouteImport; parentRoute: typeof rootRouteImport }
    '/announcements': { id: '/announcements'; path: '/announcements'; fullPath: '/announcements'; preLoaderRoute: typeof AnnouncementsRouteImport; parentRoute: typeof rootRouteImport }
    '/apply': { id: '/apply'; path: '/apply'; fullPath: '/apply'; preLoaderRoute: typeof ApplyRouteImport; parentRoute: typeof rootRouteImport }
    '/artists': { id: '/artists'; path: '/artists'; fullPath: '/artists'; preLoaderRoute: typeof ArtistsRouteImport; parentRoute: typeof rootRouteImport }
    '/artwork': { id: '/artwork'; path: '/artwork'; fullPath: '/artwork'; preLoaderRoute: typeof ArtworkRouteImport; parentRoute: typeof rootRouteImport }
    '/auth': { id: '/auth'; path: '/auth'; fullPath: '/auth'; preLoaderRoute: typeof AuthRouteImport; parentRoute: typeof rootRouteImport }
    '/bots': { id: '/bots'; path: '/bots'; fullPath: '/bots'; preLoaderRoute: typeof BotsRouteImport; parentRoute: typeof rootRouteImport }
    '/commission': { id: '/commission'; path: '/commission'; fullPath: '/commission'; preLoaderRoute: typeof CommissionRouteImport; parentRoute: typeof rootRouteImport }
    '/education': { id: '/education'; path: '/education'; fullPath: '/education'; preLoaderRoute: typeof EducationRouteImport; parentRoute: typeof rootRouteImport }
    '/faq': { id: '/faq'; path: '/faq'; fullPath: '/faq'; preLoaderRoute: typeof FaqRouteImport; parentRoute: typeof rootRouteImport }
    '/feed': { id: '/feed'; path: '/feed'; fullPath: '/feed'; preLoaderRoute: typeof FeedRouteImport; parentRoute: typeof rootRouteImport }
    '/inbox': { id: '/inbox'; path: '/inbox'; fullPath: '/inbox'; preLoaderRoute: typeof InboxRouteImport; parentRoute: typeof rootRouteImport }
    '/investors': { id: '/investors'; path: '/investors'; fullPath: '/investors'; preLoaderRoute: typeof InvestorsRouteImport; parentRoute: typeof rootRouteImport }
    '/legal': { id: '/legal'; path: '/legal'; fullPath: '/legal'; preLoaderRoute: typeof LegalRouteImport; parentRoute: typeof rootRouteImport }
    '/pay': { id: '/pay'; path: '/pay'; fullPath: '/pay'; preLoaderRoute: typeof PayRouteImport; parentRoute: typeof rootRouteImport }
    '/profile': { id: '/profile'; path: '/profile'; fullPath: '/profile'; preLoaderRoute: typeof ProfileRouteImport; parentRoute: typeof rootRouteImport }
    '/roles': { id: '/roles'; path: '/roles'; fullPath: '/roles'; preLoaderRoute: typeof RolesRouteImport; parentRoute: typeof rootRouteImport }
    '/store': { id: '/store'; path: '/store'; fullPath: '/store'; preLoaderRoute: typeof StoreRouteImport; parentRoute: typeof rootRouteImport }
    '/team': { id: '/team'; path: '/team'; fullPath: '/team'; preLoaderRoute: typeof TeamRouteImport; parentRoute: typeof rootRouteImport }
    '/why-human-art': { id: '/why-human-art'; path: '/why-human-art'; fullPath: '/why-human-art'; preLoaderRoute: typeof WhyHumanArtRouteImport; parentRoute: typeof rootRouteImport }
    '/services/': { id: '/services/'; path: '/services'; fullPath: '/services/'; preLoaderRoute: typeof ServicesIndexRouteImport; parentRoute: typeof rootRouteImport }
    '/services/$slug': { id: '/services/$slug'; path: '/services/$slug'; fullPath: '/services/$slug'; preLoaderRoute: typeof ServicesSlugRouteImport; parentRoute: typeof rootRouteImport }
  }
}

const rootRouteChildren: RootRouteChildren = {
  IndexRoute: IndexRoute,
  AboutRoute: AboutRoute,
  AnimationsRoute: AnimationsRoute,
  AnnouncementsRoute: AnnouncementsRoute,
  ApplyRoute: ApplyRoute,
  ArtistsRoute: ArtistsRoute,
  ArtworkRoute: ArtworkRoute,
  AuthRoute: AuthRoute,
  BotsRoute: BotsRoute,
  CommissionRoute: CommissionRoute,
  EducationRoute: EducationRoute,
  FaqRoute: FaqRoute,
  FeedRoute: FeedRoute,
  InboxRoute: InboxRoute,
  InvestorsRoute: InvestorsRoute,
  LegalRoute: LegalRoute,
  PayRoute: PayRoute,
  ProfileRoute: ProfileRoute,
  RolesRoute: RolesRoute,
  StoreRoute: StoreRoute,
  TeamRoute: TeamRoute,
  WhyHumanArtRoute: WhyHumanArtRoute,
  ServicesIndexRoute: ServicesIndexRoute,
  ServicesSlugRoute: ServicesSlugRoute,
}

export const routeTree = rootRouteImport
  ._addFileChildren(rootRouteChildren)
  ._addFileTypes<FileRouteTypes>()

import type { getRouter } from './router.tsx'
import type { createStart } from '@tanstack/react-start'
declare module '@tanstack/react-start' {
  interface Register {
    ssr: true
    router: Awaited<ReturnType<typeof getRouter>>
  }
}
