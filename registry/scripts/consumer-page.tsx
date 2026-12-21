"use client";
import {
  SettingsPanel as Settings,
  type ProfileSettings,
} from "@/components/blocks/settings-panel";

export function ProfilePage({
  profile,
  save,
}: {
  profile: ProfileSettings;
  save: (settings: ProfileSettings) => Promise<void>;
}) {
  return (
    <Settings
      initialValues={profile}
      onSave={async (values) => {
        await save({ ...values, email: values.email.trim() });
      }}
    />
  );
}

// @ts-expect-error Incomplete profiles must not silently pass as valid template data.
export const invalid: ProfileSettings = { email: "no-name@example.com" };
