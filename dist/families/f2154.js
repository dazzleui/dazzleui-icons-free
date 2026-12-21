import {createElement} from "react";
import {LinearCommunicationAnnotationUser} from "../icons/LinearCommunicationAnnotationUser.js";
const styles={linear:LinearCommunicationAnnotationUser};
function AnnotationUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AnnotationUser};
