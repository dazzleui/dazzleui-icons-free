const {createElement}=require("react");
const {LinearFilesFileShredder}=require("../icons/LinearFilesFileShredder.cjs");
const styles={linear:LinearFilesFileShredder};
function FileShredder({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileShredder=FileShredder;
