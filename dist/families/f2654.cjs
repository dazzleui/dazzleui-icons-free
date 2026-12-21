const {createElement}=require("react");
const {LinearFilesFileArrowLeft}=require("../icons/LinearFilesFileArrowLeft.cjs");
const styles={linear:LinearFilesFileArrowLeft};
function FileArrowLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileArrowLeft=FileArrowLeft;
