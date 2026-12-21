import {createElement} from "react";
import {LinearBuildingsHotel} from "../icons/LinearBuildingsHotel.js";
const styles={linear:LinearBuildingsHotel};
function Hotel({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Hotel};
