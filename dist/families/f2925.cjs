const {createElement}=require("react");
const {LinearMapsMagnet}=require("../icons/LinearMapsMagnet.cjs");
const styles={linear:LinearMapsMagnet};
function Magnet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Magnet=Magnet;
