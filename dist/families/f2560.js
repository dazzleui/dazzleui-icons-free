import {createElement} from "react";
import {LinearEducationMedalAlt} from "../icons/LinearEducationMedalAlt.js";
const styles={linear:LinearEducationMedalAlt};
function MedalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MedalAlt};
