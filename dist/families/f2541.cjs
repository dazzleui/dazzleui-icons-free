const {createElement}=require("react");
const {LinearEditingTrash}=require("../icons/LinearEditingTrash.cjs");
const styles={linear:LinearEditingTrash};
function Trash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Trash=Trash;
