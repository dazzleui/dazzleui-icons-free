const {createElement}=require("react");
const {LinearCodingCodeMerge}=require("../icons/LinearCodingCodeMerge.cjs");
const styles={linear:LinearCodingCodeMerge};
function CodeMerge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CodeMerge=CodeMerge;
