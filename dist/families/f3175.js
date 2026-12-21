import {createElement} from "react";
import {LinearShapesClub} from "../icons/LinearShapesClub.js";
const styles={linear:LinearShapesClub};
function Club({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Club};
