const {createElement}=require("react");
const {LinearBusinessReciept}=require("../icons/LinearBusinessReciept.cjs");
const styles={linear:LinearBusinessReciept};
function Reciept({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Reciept=Reciept;
