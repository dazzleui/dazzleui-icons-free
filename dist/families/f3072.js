import {createElement} from "react";
import {LinearPeopleFaceFrown} from "../icons/LinearPeopleFaceFrown.js";
const styles={linear:LinearPeopleFaceFrown};
function PeopleFaceFrown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PeopleFaceFrown};
