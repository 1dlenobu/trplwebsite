/**
 * Strapi content type declarations for better TypeScript support
 */

declare module '@strapi/strapi' {
  export interface ContentTypeMap {
    'api::article.article': any;
    'api::contact-form-submission.contact-form-submission': any;
    'api::facility.facility': any;
    'api::faculty.faculty': any;
    'api::homepage.homepage': any;
    'api::student-project.student-project': any;
  }
  
  export type ContentType = keyof ContentTypeMap;
  
  export interface Factories {
    createCoreController<T extends ContentType>(uid: T): any;
    createCoreRouter<T extends ContentType>(uid: T): any;
    createCoreService<T extends ContentType>(uid: T): any;
  }
  
  export const factories: Factories;
}