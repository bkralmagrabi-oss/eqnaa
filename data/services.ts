import type { ComponentType, SVGProps } from "react";
import {
  ServiceRepresentationIcon,
  ServiceContractIcon,
  ServiceCompanyIcon,
  ServiceDisputeIcon,
  ServiceConsultationIcon,
  ServiceNotarizationIcon,
} from "@/components/icons/brand";

export type ServiceId =
  | "representation"
  | "contracts"
  | "companyFormation"
  | "disputeResolution"
  | "consultations"
  | "notarization";

export interface ServiceItem {
  id: ServiceId;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  messageKey: `services.${ServiceId}`;
}

export const services: ServiceItem[] = [
  {
    id: "representation",
    icon: ServiceRepresentationIcon,
    messageKey: "services.representation",
  },
  {
    id: "contracts",
    icon: ServiceContractIcon,
    messageKey: "services.contracts",
  },
  {
    id: "companyFormation",
    icon: ServiceCompanyIcon,
    messageKey: "services.companyFormation",
  },
  {
    id: "disputeResolution",
    icon: ServiceDisputeIcon,
    messageKey: "services.disputeResolution",
  },
  {
    id: "consultations",
    icon: ServiceConsultationIcon,
    messageKey: "services.consultations",
  },
  {
    id: "notarization",
    icon: ServiceNotarizationIcon,
    messageKey: "services.notarization",
  },
];
