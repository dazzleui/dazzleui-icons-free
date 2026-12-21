const {createElement}=require("react");
const {LinearFilesFileQuestionAlt1}=require("../icons/LinearFilesFileQuestionAlt1.cjs");
const styles={linear:LinearFilesFileQuestionAlt1};
function FileQuestionAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileQuestionAlt1=FileQuestionAlt1;
