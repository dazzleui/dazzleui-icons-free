import {createElement} from "react";
import {LinearFilmVideoCloudMusic} from "../icons/LinearFilmVideoCloudMusic.js";
const styles={linear:LinearFilmVideoCloudMusic};
function CloudMusic({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudMusic};
