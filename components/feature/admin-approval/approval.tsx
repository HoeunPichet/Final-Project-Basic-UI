import React from 'react';
import Maincard from '../card/main-card';
const Approval = () => {
  return (
    <>
      <Maincard>
        <div className="flex flex-col items-center justify-center p-5 h-screen">
          <h3 className="text-h3 text-grey-900 text-center">Waiting for Admin Approval</h3>
          <p className="text-p1 text-grey-800 text-center">
            Your museum profile is currently under review. Please wait for admin approval.
          </p>
        </div>
      </Maincard>
    </>
  );
};

export default Approval;