from pathlib import Path

patches = [
    {
        'path': Path('src/app/api/cart/[cartId]/route.ts'),
        'old': 'import { NextResponse } from "next/server";\nimport { getCart } from "../../../../lib/cart";\n\nexport async function GET(\n  req: NextRequest,\n  context: {\n    params: Promise<{ cartId: string }>;\n  }\n) {\n  const cart = await getCart(\n    params.cartId\n  );\n\n  return NextResponse.json(cart);\n}\n',
        'new': 'import { NextRequest, NextResponse } from "next/server";\nimport { getCart } from "../../../../lib/cart";\n\nexport async function GET(\n  req: NextRequest,\n  context: {\n    params: Promise<{ cartId: string }>;\n  }\n) {\n  const { cartId } = await context.params;\n  const cart = await getCart(cartId);\n\n  return NextResponse.json(cart);\n}\n',
    },
    {
        'path': Path('src/app/api/cart/[cartId]/items/itemsId/route.ts'),
        'old': 'import { NextResponse } from "next/server";\nimport { updateCartItem } from "../../../../../../lib/cart";\n\nexport async function PUT(\n  request: Request,\n  { params }: any\n) {\n  const body = await request.json();\n\n  const cart = await updateCartItem(\n    params.cartId,\n    params.itemId,\n    body.quantity\n  );\n\n  return NextResponse.json(cart);\n}\n',
        'new': 'import { NextRequest, NextResponse } from "next/server";\nimport { updateCartItem } from "../../../../../../lib/cart";\n\nexport async function PUT(\n  request: NextRequest,\n  context: {\n    params: Promise<{ cartId: string; itemId: string }>;\n  }\n) {\n  const { cartId, itemId } = await context.params;\n  const body = await request.json();\n\n  const cart = await updateCartItem(\n    cartId,\n    itemId,\n    body.quantity\n  );\n\n  return NextResponse.json(cart);\n}\n',
    },
    {
        'path': Path('src/app/api/cart/[cartId]/items/itemsId/delete/route.ts'),
        'old': 'import { NextResponse } from "next/server";\nimport { removeCartItem } from "../../../../../../../lib/cart";\n\nexport async function DELETE(\n  request: Request,\n  { params }: any\n) {\n  const result = await removeCartItem(\n    params.cartId,\n    params.itemId\n  );\n\n  return NextResponse.json(result);\n}\n',
        'new': 'import { NextRequest, NextResponse } from "next/server";\nimport { removeCartItem } from "../../../../../../../lib/cart";\n\nexport async function DELETE(\n  request: NextRequest,\n  context: {\n    params: Promise<{ cartId: string; itemId: string }>;\n  }\n) {\n  const { cartId, itemId } = await context.params;\n  const result = await removeCartItem(\n    cartId,\n    itemId\n  );\n\n  return NextResponse.json(result);\n}\n',
    },
]

for patch in patches:
    path = patch['path']
    if not path.exists():
        print(f"MISSING: {path}")
        continue
    text = path.read_text(encoding='utf-8')
    if patch['old'] not in text:
        print(f"NO MATCH in {path}")
        print(text)
        continue
    path.write_text(text.replace(patch['old'], patch['new']), encoding='utf-8')
    print(f"PATCHED: {path}")
