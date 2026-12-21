const {createElement}=require("react");
const {LinearCodingNotdef}=require("../icons/LinearCodingNotdef.cjs");
const styles={linear:LinearCodingNotdef};
function Notdef({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Notdef=Notdef;
