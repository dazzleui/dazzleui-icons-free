const {createElement}=require("react");
const {LinearFilesFileArrowDownAlt}=require("../icons/LinearFilesFileArrowDownAlt.cjs");
const styles={linear:LinearFilesFileArrowDownAlt};
function FileArrowDownAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileArrowDownAlt=FileArrowDownAlt;
