const {createElement}=require("react");
const {LinearEditingPencil}=require("../icons/LinearEditingPencil.cjs");
const styles={linear:LinearEditingPencil};
function Pencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Pencil=Pencil;
