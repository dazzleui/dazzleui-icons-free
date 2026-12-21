const {createElement}=require("react");
const {LinearFilmVideoVideoArrowUpRight}=require("../icons/LinearFilmVideoVideoArrowUpRight.cjs");
const styles={linear:LinearFilmVideoVideoArrowUpRight};
function VideoArrowUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.VideoArrowUpRight=VideoArrowUpRight;
