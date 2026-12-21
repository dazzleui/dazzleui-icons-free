const {createElement}=require("react");
const {LinearFilesFileDashedLine}=require("../icons/LinearFilesFileDashedLine.cjs");
const styles={linear:LinearFilesFileDashedLine};
function FileDashedLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileDashedLine=FileDashedLine;
