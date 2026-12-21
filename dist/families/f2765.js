import {createElement} from "react";
import {LinearFilmVideoDiscDrive} from "../icons/LinearFilmVideoDiscDrive.js";
const styles={linear:LinearFilmVideoDiscDrive};
function DiscDrive({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiscDrive};
