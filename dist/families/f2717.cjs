const {createElement}=require("react");
const {LinearFilesFloppyDisk}=require("../icons/LinearFilesFloppyDisk.cjs");
const styles={linear:LinearFilesFloppyDisk};
function FloppyDisk({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FloppyDisk=FloppyDisk;
