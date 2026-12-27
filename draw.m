#import <Cocoa/Cocoa.h>
int main(){@autoreleasepool{
NSBitmapImageRep *b=[[NSBitmapImageRep alloc]initWithBitmapDataPlanes:NULL pixelsWide:1024 pixelsHigh:1024 bitsPerSample:8 samplesPerPixel:4 hasAlpha:YES isPlanar:NO colorSpaceName:NSDeviceRGBColorSpace bytesPerRow:0 bitsPerPixel:0];
[NSGraphicsContext setCurrentContext:[NSGraphicsContext graphicsContextWithBitmapImageRep:b]];
[[NSColor blackColor] set];[[NSBezierPath bezierPathWithRoundedRect:NSMakeRect(72,72,880,880) xRadius:200 yRadius:200] fill];
NSFont *font=[NSFont systemFontOfSize:735 weight:NSFontWeightMedium];
NSBezierPath *p=[NSBezierPath bezierPath];[p moveToPoint:NSZeroPoint];[p appendBezierPathWithGlyph:[font glyphWithName:@"X"] inFont:font];
NSRect rect=p.bounds;NSLog(@"%@ %@",font.fontName,NSStringFromRect(rect));
NSAffineTransform *t=[NSAffineTransform transform];[t translateXBy:512-NSMidX(rect) yBy:512-NSMidY(rect)];[p transformUsingAffineTransform:t];[[NSColor whiteColor]set];[p fill];
[[b representationUsingType:NSBitmapImageFileTypePNG properties:@{}]writeToFile:@"icon.png" atomically:YES];}}
