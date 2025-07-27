"use client";
import { Button } from '@/components/ui/button';
import { ArrowRight, UserTag } from 'iconsax-reactjs';
import React, { FC, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useTranslations } from 'use-intl';
import LoadingForm from '@/components/feature/loading/loading-form';

export const RoleComponent: FC = () => {
  const t = useTranslations("rolePage");
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false); // Add loading state
  const router = useRouter();

  const handleRoleSelection = (role: string) => {
    setSelectedRole(role);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedRole) {
      setIsLoading(true); // Start loading
      try {
        // Simulate async operation (e.g., API call or navigation delay)
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (selectedRole === 'visitor') {
          router.push('/register/visitor?role=visitor');
        } else if (selectedRole === 'museum_owner') {
          router.push('/register/museum-owner?role=museum_owner');
        }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        toast.error("An error occurred. Please try again.");
      } finally {
        setIsLoading(false); // Stop loading
      }
    } else {
      toast.error("Please select a role to continue");
    }
  };

  return (
    <div className="text-center  lg:text-left flex flex-col items-center lg:items-start gap-10 mx-auto">
      <form onSubmit={handleSubmit} className="w-full sm:mt-20 mt-20 md:mt-40 lg:mt-0">
        <h1 className="text-h5 lg:text-h4 text-primary-700 mb-6">
          {t("pick")}
        </h1>

        {/* Role Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* Visitor Card */}
          <label
            className={`bg-white rounded-lg border-2 ${
              selectedRole === 'visitor' ? 'border-primary-700' : 'border-grey-100'
            } p-6 cursor-pointer card-hover transition-all duration-300`}
          >
            <input
              type="radio"
              name="role"
              value="visitor"
              className="sr-only"
              checked={selectedRole === 'visitor'}
              onChange={() => handleRoleSelection('visitor')}
            />
            <div className="text-center">
              <div className="rounded-full flex items-center justify-center mx-auto mb-4">
                <UserTag
                  size={40}
                  color={selectedRole === 'visitor' ? "#B50000" : "#5B5B5B"}
                  className={
                    selectedRole === 'visitor'
                      ? '[&>*]:stroke-1 fill-primary-50 [&>*:last-child]:fill-primary-700'
                      : '[&>*]:stroke-1'
                  }
                />
              </div>
              <h3 className="text-h5 text-grey-900 mb-2">{t("visitor")}</h3>
              <p className="text-grey-800">{t("explore")}</p>
            </div>
          </label>

          {/* Museum Owner Card */}
          <label
            className={`bg-white rounded-lg border-2 ${
              selectedRole === 'museum_owner' ? 'border-primary-700' : 'border-grey-100'
            } p-6 cursor-pointer transition-all duration-300`}
          >
            <input
              type="radio"
              name="role"
              value="museum_owner"
              className="sr-only"
              checked={selectedRole === 'museum_owner'}
              onChange={() => handleRoleSelection('museum_owner')}
            />
            <div className="text-center">
              <div className="rounded-full flex items-center justify-center mx-auto mb-4">
                <UserTag
                  size={40}
                  color={selectedRole === 'museum_owner' ? "#B50000" : "#5B5B5B"}
                  className={
                    selectedRole === 'museum_owner'
                      ? '[&>*]:stroke-1 fill-primary-50 [&>*:last-child]:fill-primary-700'
                      : '[&>*]:stroke-1'
                  }
                />
              </div>
              <h3 className="text-h5 text-grey-900 mb-2">{t("owner")}</h3>
              <p className="text-grey-800">{t("museumOwner")}</p>
            </div>
          </label>
        </div>

        {/* Next Button with Logo */}
        <Button
          className="w-full flex items-center justify-center gap-2"
          type="submit"
          disabled={isLoading} // Disable button during loading
        >
          {isLoading ? (
            <>
              <LoadingForm title={t("nexting")}/>
            </>
          ) : (
            <>
              <span>{t("next")}</span>
              <ArrowRight className="[&>*]:stroke-2" color="#FFFFFF" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
};