import {createElement} from "react";
import {LinearBuildingsCampground} from "../icons/LinearBuildingsCampground.js";
const styles={linear:LinearBuildingsCampground};
function Campground({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Campground};
