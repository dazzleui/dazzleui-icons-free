const {createElement}=require("react");
const {LinearMoneyDollarCircleList}=require("../icons/LinearMoneyDollarCircleList.cjs");
const styles={linear:LinearMoneyDollarCircleList};
function DollarCircleList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DollarCircleList=DollarCircleList;
