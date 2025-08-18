import siteConfig from "@/config/config.json";
import { DiscussionEmbed } from "disqus-react";
import React from "react";

interface DisqusProps {
  className?: string;
  config?: {
    url: string;
    identifier: string;
    title?: string;
  };
}

const Disqus = ({ className, config }: DisqusProps) => {
  const { disqus } = siteConfig;
  const disqusConfig = config ?? disqus.settings;
  return (
    <div className={className}>
      {disqus.enable && (
        <DiscussionEmbed shortname={disqus.shortname} config={disqusConfig} />
      )}
    </div>
  );
};

export default Disqus;
