import { Heart } from "iconsax-reactjs";
import React, { useId } from "react";

type FavoriteProps = {
    id: string | number;
    isFavorite: boolean;
};

const Favorite: React.FC<FavoriteProps> = ({ id, isFavorite }) => {
    const uniqueId = useId(); // ensures a unique ID per component

    return (
        <label htmlFor={`favorite-${uniqueId}`} className="cursor-pointer flex h-10 w-10 rounded-full items-center justify-center bg-white hadow-100">
            <input
                type="checkbox"
                name="favorite"
                id={`favorite-${uniqueId}`}
                value={id}
                className="sr-only peer"
                defaultChecked={isFavorite}
            />
            <Heart className="[&>*]:stroke-primary-700 peer-checked:fill-primary-700" size={20} />
        </label>
    );
};

export default Favorite;
