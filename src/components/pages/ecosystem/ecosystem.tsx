import * as React from "react";
import { Language } from "../../../../types/language";
import { ecosystemResourceLinks } from "../../../data/resource-link-sections";
import PageHeading from "../../modules/page-heading/page-heading";
import TopLogo from "../../modules/top-logo/top-logo";
import Container from "../../ui-library/container/container";
import { grid } from "../../ui-library/design-tokens/grid";
import MarginBox from "../../ui-library/margin-box/margin-box";
import LinksSection from "../../ui-library/links-section/links-section";
import GovernanceAndProposals from "./governance-and-proposals/governance-and-proposals";
import LogoDivider from "./logo-divider/logo-divider";

const headings = {
  reps: {
    en: "Q2 2021 elect DRC Community Core Contributors",
    zh: "2021年第二季度DRC社区代表",
  },
  ecosystem: {
    en: "Ecosystem Resources",
    zh: "Ecosystem Resources",
  },
  media: {
    en: "Press and Media",
    zh: "媒体 - 新闻",
  },
};

interface EcosystemProps {
  lang?: Language;
}

const Ecosystem: React.FC<EcosystemProps> = ({ lang = "en" }) => {
  return (
    <Container>
      <PageHeading />

      <TopLogo />

      <MarginBox
        margin={{ desktop: { bottom: grid(6) }, mobile: { bottom: grid(5) } }}
      >
        <GovernanceAndProposals lang={lang} />
      </MarginBox>

      <LogoDivider />

      <MarginBox margin={{ bottom: grid(3) }}>
        <LinksSection
          heading={headings.ecosystem[lang]}
          links={ecosystemResourceLinks}
        />
      </MarginBox>

      {/* <MarginBox margin={{ bottom: grid(3) }}>
        <LinksSection heading={headings.media[lang]} links={mediaPostLinks} />
      </MarginBox> */}
    </Container>
  );
};

export default Ecosystem;
