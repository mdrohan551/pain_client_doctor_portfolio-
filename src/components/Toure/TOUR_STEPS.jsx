import React from 'react';

export const TOUR_STEPS = [
  {
    target: ".profile-tour-target",
    disableBeacon: true,
    content: (
      <div className="text-left">
        <p className="font-bold">Admin User</p>
        <p className="text-xs text-gray-500 mb-2">admin@deepverselab.com</p>
        <p>Manage your profile and logout from here.</p>
      </div>
    ),
    placement: "bottom",
  },
  {
    target: ".appointments-header-tour",
    content: "Here you can oversee all patient bookings and details.",
    placement: "bottom",
  },
  {
    target: ".status-select-tour",
    content: (
      <div className="text-left">
        <p className="font-bold mb-1">Update Status</p>
        <p className="text-xs">Quickly change appointment status:</p>
        <ul className="text-xs mt-2 list-disc ml-4">
          <li className="text-orange-600 font-bold">Pending</li>
          <li className="text-green-600 font-bold">Confirmed</li>
          <li className="text-red-600 font-bold">Cancelled</li>
        </ul>
      </div>
    ),
    placement: "top",
  },
  {
    target: ".settings-tour-target",
    content: "Update site configuration like Logo, Phone, and Social Links.",
    placement: "top",
  },
];

export const TOUR_STYLES = {
  options: {
    primaryColor: "#3b82f6",
    zIndex: 1000,
  },
};