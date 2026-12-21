const {createElement}=require("react");
const {LinearMoneyCircleDollar}=require("../icons/LinearMoneyCircleDollar.cjs");
const styles={linear:LinearMoneyCircleDollar};
function CircleDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleDollar=CircleDollar;
