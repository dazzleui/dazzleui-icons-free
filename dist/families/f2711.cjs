const {createElement}=require("react");
const {LinearFilesFileZipper}=require("../icons/LinearFilesFileZipper.cjs");
const styles={linear:LinearFilesFileZipper};
function FileZipper({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileZipper=FileZipper;
