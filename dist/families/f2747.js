import {createElement} from "react";
import {LinearFilmVideoCircleMicrophone} from "../icons/LinearFilmVideoCircleMicrophone.js";
const styles={linear:LinearFilmVideoCircleMicrophone};
function CircleMicrophone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleMicrophone};
