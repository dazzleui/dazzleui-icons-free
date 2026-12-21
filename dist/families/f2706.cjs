const {createElement}=require("react");
const {LinearFilesFileUser}=require("../icons/LinearFilesFileUser.cjs");
const styles={linear:LinearFilesFileUser};
function FileUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileUser=FileUser;
