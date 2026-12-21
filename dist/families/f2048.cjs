const {createElement}=require("react");
const {LinearBusinessSquareDollar}=require("../icons/LinearBusinessSquareDollar.cjs");
const styles={linear:LinearBusinessSquareDollar};
function SquareDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareDollar=SquareDollar;
