const {createElement}=require("react");
const {LinearFilesFileRedo}=require("../icons/LinearFilesFileRedo.cjs");
const styles={linear:LinearFilesFileRedo};
function FileRedo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileRedo=FileRedo;
