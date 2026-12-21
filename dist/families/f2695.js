import {createElement} from "react";
import {LinearFilesFileQuestionAlt1} from "../icons/LinearFilesFileQuestionAlt1.js";
const styles={linear:LinearFilesFileQuestionAlt1};
function FileQuestionAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileQuestionAlt1};
