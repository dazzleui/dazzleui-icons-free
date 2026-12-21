import {createElement} from "react";
import {LinearCommunicationAnnotation} from "../icons/LinearCommunicationAnnotation.js";
const styles={linear:LinearCommunicationAnnotation};
function Annotation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Annotation};
