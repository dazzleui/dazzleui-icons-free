const {createElement}=require("react");
const {LinearFilesFileQuestionAlt}=require("../icons/LinearFilesFileQuestionAlt.cjs");
const styles={linear:LinearFilesFileQuestionAlt};
function FileQuestionAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileQuestionAlt=FileQuestionAlt;
