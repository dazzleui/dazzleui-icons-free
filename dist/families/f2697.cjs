const {createElement}=require("react");
const {LinearFilesFileQuestion}=require("../icons/LinearFilesFileQuestion.cjs");
const styles={linear:LinearFilesFileQuestion};
function FileQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileQuestion=FileQuestion;
