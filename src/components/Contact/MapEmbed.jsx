import React from "react";

export default function MapEmbed() {
  return (
    <div className="embed-responsive embed-responsive-16by9 rounded" style={{ overflow: "hidden" }}>
      <iframe
        className="embed-responsive-item"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d385398.3856050099!2d28.73198721318631!3d41.00549575554279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caa3e4d5b5f5b3%3A0x7e5b71bc6a40f8f1!2zSXN0YW5idWwsIFTDvHJraXll!5e0!3m2!1str!2str!4v1693754672332!5m2!1str!2str"
        allowFullScreen
        loading="lazy"
        title="Map"
      />
    </div>
  );
}
