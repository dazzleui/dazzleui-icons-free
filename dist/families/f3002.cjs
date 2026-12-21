const {createElement}=require("react");
const {LinearMoneyBadgeDollar}=require("../icons/LinearMoneyBadgeDollar.cjs");
const styles={linear:LinearMoneyBadgeDollar};
function BadgeDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BadgeDollar=BadgeDollar;
