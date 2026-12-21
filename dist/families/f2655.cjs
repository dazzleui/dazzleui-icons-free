const {createElement}=require("react");
const {LinearFilesFileArrowRight}=require("../icons/LinearFilesFileArrowRight.cjs");
const styles={linear:LinearFilesFileArrowRight};
function FileArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileArrowRight=FileArrowRight;
