const {createElement}=require("react");
const {LinearFilesFileArrowUp}=require("../icons/LinearFilesFileArrowUp.cjs");
const styles={linear:LinearFilesFileArrowUp};
function FileArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileArrowUp=FileArrowUp;
