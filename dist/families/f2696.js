import {createElement} from "react";
import {LinearFilesFileQuestionAlt} from "../icons/LinearFilesFileQuestionAlt.js";
const styles={linear:LinearFilesFileQuestionAlt};
function FileQuestionAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileQuestionAlt};
