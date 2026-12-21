import {createElement} from "react";
import {LinearFilmVideoAlbumCollection} from "../icons/LinearFilmVideoAlbumCollection.js";
const styles={linear:LinearFilmVideoAlbumCollection};
function AlbumCollection({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlbumCollection};
