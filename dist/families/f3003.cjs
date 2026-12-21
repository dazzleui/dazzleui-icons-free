const {createElement}=require("react");
const {LinearMoneyBadgePercent}=require("../icons/LinearMoneyBadgePercent.cjs");
const styles={linear:LinearMoneyBadgePercent};
function BadgePercent({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BadgePercent=BadgePercent;
