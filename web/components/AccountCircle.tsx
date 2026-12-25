/**
 * @see https://react.dev/reference/react/useState
 */
"use client";

import { useState } from "react";
import { initials } from "@/lib/initials";

/** Properties of the circle. */
interface AccountCircleProps {
  /** Name from which the initials are taken. */
  name: string;
  /** Address of the picture, or null if there is none. */
  picture: string | null;
  /** Classes of the size of the circle, for the picture and for the initials. */
  className?: string;
}

/** Circle with the avatar of the user, or with the initials if there is no picture or it does not load. */
export function AccountCircle({
  name,
  picture,
  className = "",
}: AccountCircleProps) {
  const [failedPicture, setFailedPicture] = useState<string>();
  if (!picture || picture === failedPicture) {
    return (
      <span
        aria-hidden="true"
        className={`ui-avatar ui-avatar-own ${className}`}
      >
        {initials(name)}
      </span>
    );
  }
  return (
    <img
      ref={(image) => {
        if (image?.complete && image.naturalWidth === 0) {
          setFailedPicture(picture);
        }
      }}
      alt=""
      className={`ui-avatar object-cover ${className}`}
      src={picture}
      onError={() => setFailedPicture(picture)}
    />
  );
}
