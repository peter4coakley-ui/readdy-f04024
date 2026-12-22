import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import About from "../pages/about/page";
import Services from "../pages/services/page";
import CommercialDronePhotography from "../pages/commercial-drone-photography-el-paso/page";
import Projects from "../pages/projects/page";
import Process from "../pages/process/page";
import Contact from "../pages/contact/page";
import Blog from "../pages/blog/page";
import Faq from "../pages/faq/page";
import BlogPost from "../pages/blog/real-estate-drone-photography-cost-el-paso/page";
import AerialVideoBlogPost from "../pages/blog/aerial-drone-video-cost-el-paso-tx/page";
import ConstructionMonitoringBlogPost from "../pages/blog/construction-site-drone-monitoring-el-paso-tx/page";
import SellFasterBlogPost from "../pages/blog/real-estate-drone-photography-sell-faster-el-paso/page";
import CommercialServicesBlogPost from "../pages/blog/commercial-drone-services-benefits/page";
import DronePhotographyCostBlogPost from "../pages/blog/drone-photography-cost-el-paso/page";
import FaaPart107BlogPost from "../pages/blog/faa-part-107-licensed-drone-pilot-el-paso/page";
import SocialMediaMarketingBlogPost from "../pages/blog/drone-video-social-media-marketing/page";
import RoofInspectionBlogPost from "../pages/blog/drone-roof-inspection-el-paso-tx/page";
import MappingSurveyingBlogPost from "../pages/blog/drone-mapping-and-surveying/page";
import RealEstateDronePhotographyBlogPost from "../pages/blog/drone-photography-real-estate/page";
import EventDroneCoverageBlogPost from "../pages/blog/event-drone-coverage-el-paso/page";
import VacationRentalBlogPost from "../pages/blog/drone-photography-el-paso-vacation-rentals/page";
import LandRanchListingsBlogPost from "../pages/blog/aerial-photography-land-ranch-listings-west-texas/page";
import PreparePropertyDroneShootBlogPost from "../pages/blog/prepare-property-real-estate-drone-shoot-el-paso/page";
import ApartmentComplexesBlogPost from "../pages/blog/drone-photography-apartment-complexes-el-paso/page";
import CommercialRealEstateBlogPost from "../pages/blog/commercial-real-estate-drone-photography-el-paso/page";
import HowLongDroneShootBlogPost from "../pages/blog/how-long-does-drone-shoot-take-el-paso/page";
import BestTimeOfDayBlogPost from "../pages/blog/best-time-of-day-drone-photos-el-paso/page";
import DroneShootDeliverablesBlogPost from "../pages/blog/drone-shoot-deliverables-el-paso/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "/commercial-drone-photography-el-paso",
    element: <CommercialDronePhotography />,
  },
  {
    path: "/projects",
    element: <Projects />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/faq",
    element: <Faq />,
  },
  {
    path: "/blog/real-estate-drone-photography-cost-el-paso",
    element: <BlogPost />,
  },
  {
    path: "/blog/aerial-drone-video-cost-el-paso-tx",
    element: <AerialVideoBlogPost />,
  },
  {
    path: "/blog/construction-site-drone-monitoring-el-paso-tx",
    element: <ConstructionMonitoringBlogPost />,
  },
  {
    path: "/blog/real-estate-drone-photography-sell-faster-el-paso",
    element: <SellFasterBlogPost />,
  },
  {
    path: "/blog/commercial-drone-services-benefits",
    element: <CommercialServicesBlogPost />,
  },
  {
    path: "/blog/drone-photography-cost-el-paso",
    element: <DronePhotographyCostBlogPost />,
  },
  {
    path: "/blog/faa-part-107-licensed-drone-pilot-el-paso",
    element: <FaaPart107BlogPost />,
  },
  {
    path: "/blog/drone-video-social-media-marketing",
    element: <SocialMediaMarketingBlogPost />,
  },
  {
    path: "/blog/drone-roof-inspection-el-paso-tx",
    element: <RoofInspectionBlogPost />,
  },
  {
    path: "/blog/drone-mapping-and-surveying",
    element: <MappingSurveyingBlogPost />,
  },
  {
    path: "/blog/drone-photography-real-estate",
    element: <RealEstateDronePhotographyBlogPost />,
  },
  {
    path: "/blog/event-drone-coverage-el-paso",
    element: <EventDroneCoverageBlogPost />,
  },
  {
    path: "/blog/drone-photography-el-paso-vacation-rentals",
    element: <VacationRentalBlogPost />,
  },
  {
    path: "/blog/prepare-property-real-estate-drone-shoot-el-paso",
    element: <PreparePropertyDroneShootBlogPost />,
  },
  {
    path: "/blog/aerial-photography-land-ranch-listings-west-texas",
    element: <LandRanchListingsBlogPost />,
  },
  {
    path: "/blog/drone-photography-apartment-complexes-el-paso",
    element: <ApartmentComplexesBlogPost />,
  },
  {
    path: "/blog/commercial-real-estate-drone-photography-el-paso",
    element: <CommercialRealEstateBlogPost />,
  },
  {
    path: "/blog/how-long-does-drone-shoot-take-el-paso",
    element: <HowLongDroneShootBlogPost />,
  },
  {
    path: "/blog/best-time-of-day-drone-photos-el-paso",
    element: <BestTimeOfDayBlogPost />,
  },
  {
    path: "/blog/drone-shoot-deliverables-el-paso",
    element: <DroneShootDeliverablesBlogPost />,
  },
  {
    path: "/process",
    element: <Process />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;