const {createElement}=require("react");
const {LinearEditingPencilSlash}=require("../icons/LinearEditingPencilSlash.cjs");
const styles={linear:LinearEditingPencilSlash};
function PencilSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PencilSlash=PencilSlash;
